<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;

class TranslationService
{
    protected $enabled;
    protected $apiUrl;
    protected $provider;

    public function __construct()
    {
        $this->enabled = config('services.translation.enabled', true);
        $this->provider = config('services.translation.provider', 'libretranslate');
        $this->apiUrl = config('services.translation.api_url', 'https://libretranslate.de/translate');
    }

    /**
     * Traduce un texto de español a inglés usando LibreTranslate (gratuito)
     * 
     * @param string $text Texto a traducir
     * @param string $from Idioma origen (default: 'es')
     * @param string $to Idioma destino (default: 'en')
     * @param bool $fallbackToOriginal Si es true, retorna el texto original si falla la traducción
     * @return string|null Texto traducido, o null si falla (o el texto original si $fallbackToOriginal es true)
     */
    public function translate(string $text, string $from = 'es', string $to = 'en', bool $fallbackToOriginal = false): ?string
    {
        // Si está vacío, retornar null
        if (empty(trim($text))) {
            return null;
        }

        // Si la traducción está deshabilitada, retornar null o el texto original según el fallback
        if (!$this->enabled) {
            Log::warning('TranslationService: Traducción deshabilitada');
            return $fallbackToOriginal ? $text : null;
        }

        // Si el idioma origen y destino son iguales, retornar el texto original
        if ($from === $to) {
            return $text;
        }

        try {
            // Cachear traducciones para evitar llamadas repetidas
            $cacheKey = 'translation_' . md5($text . $from . $to);
            
            $translated = Cache::remember($cacheKey, now()->addDays(30), function () use ($text, $from, $to) {
                return $this->translateWithLibreTranslate($text, $from, $to);
            });

            // Si la traducción falló y se solicita fallback, retornar el texto original
            if ($translated === null && $fallbackToOriginal) {
                Log::warning('TranslationService: Traducción falló, usando texto original como fallback', [
                    'text_preview' => substr($text, 0, 50) . '...',
                ]);
                return $text;
            }

            return $translated;
        } catch (\Exception $e) {
            Log::error('Error traduciendo texto: ' . $e->getMessage(), [
                'text_preview' => substr($text, 0, 100),
                'from' => $from,
                'to' => $to,
            ]);
            
            // Si se solicita fallback, retornar el texto original
            return $fallbackToOriginal ? $text : null;
        }
    }

    /**
     * Traduce usando LibreTranslate API (gratuito y open source)
     */
    protected function translateWithLibreTranslate(string $text, string $from, string $to): ?string
    {
        try {
            // Mapear códigos de idioma a los que usa LibreTranslate
            $langMap = [
                'es' => 'es',
                'en' => 'en',
                'fr' => 'fr',
                'de' => 'de',
                'it' => 'it',
                'pt' => 'pt',
            ];

            $fromLang = $langMap[$from] ?? $from;
            $toLang = $langMap[$to] ?? $to;

            // Limitar el tamaño del texto para evitar errores (LibreTranslate tiene límites)
            $maxLength = 5000;
            if (strlen($text) > $maxLength) {
                $text = substr($text, 0, $maxLength);
                Log::warning('Texto truncado para traducción', ['original_length' => strlen($text)]);
            }

            $response = Http::timeout(30)->post($this->apiUrl, [
                'q' => $text,
                'source' => $fromLang,
                'target' => $toLang,
                'format' => 'text',
            ]);

            if ($response->successful()) {
                $data = $response->json();
                return $data['translatedText'] ?? null;
            } else {
                Log::error('Error en respuesta de LibreTranslate', [
                    'status' => $response->status(),
                    'body' => $response->body(),
                ]);
                
                // Intentar con MyMemory como fallback
                return $this->translateWithMyMemory($text, $from, $to);
            }
        } catch (\Exception $e) {
            Log::error('Error en LibreTranslate: ' . $e->getMessage());
            
            // Intentar con MyMemory como fallback
            return $this->translateWithMyMemory($text, $from, $to);
        }
    }

    /**
     * Traduce usando MyMemory Translation API (gratuito, 10,000 palabras/día)
     * Usado como fallback si LibreTranslate falla
     */
    protected function translateWithMyMemory(string $text, string $from, string $to): ?string
    {
        try {
            $maxLength = 500;
            if (strlen($text) > $maxLength) {
                $text = substr($text, 0, $maxLength);
            }

            $response = Http::timeout(30)->get('https://api.mymemory.translated.net/get', [
                'q' => $text,
                'langpair' => $from . '|' . $to,
            ]);

            if ($response->successful()) {
                $data = $response->json();
                if (isset($data['responseData']['translatedText'])) {
                    return $data['responseData']['translatedText'];
                }
            }
        } catch (\Exception $e) {
            Log::error('Error en MyMemory: ' . $e->getMessage());
        }

        return null;
    }

    /**
     * Traduce múltiples textos en batch
     */
    public function translateBatch(array $texts, string $from = 'es', string $to = 'en'): array
    {
        if (!$this->enabled) {
            return array_fill(0, count($texts), null);
        }

        if ($from === $to) {
            return $texts;
        }

        $results = [];
        foreach ($texts as $text) {
            $results[] = $this->translate($text, $from, $to);
        }

        return $results;
    }

    /**
     * Verifica si el servicio está disponible
     */
    public function isEnabled(): bool
    {
        return $this->enabled;
    }
}

