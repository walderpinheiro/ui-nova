// Tipos mínimos da Web Speech API (SpeechRecognition) que não existem na lib DOM do TypeScript.
// Arquivo de script global (sem import/export) para os specs e composables que usam os nomes diretamente.
// Só os campos usados pelo projeto; sem `extends Event` e com `item`/iterator opcionais para que objetos de teste sejam atribuíveis.

interface SpeechRecognitionAlternative {
  readonly transcript: string
  readonly confidence?: number
}

interface SpeechRecognitionResult {
  readonly isFinal: boolean
  readonly length: number
  item?(index: number): SpeechRecognitionAlternative
  [index: number]: SpeechRecognitionAlternative
  [Symbol.iterator]?(): IterableIterator<SpeechRecognitionAlternative>
}

interface SpeechRecognitionResultList {
  readonly length: number
  item?(index: number): SpeechRecognitionResult
  [index: number]: SpeechRecognitionResult
  [Symbol.iterator]?(): IterableIterator<SpeechRecognitionResult>
}

interface SpeechRecognitionEvent {
  readonly resultIndex: number
  readonly results: SpeechRecognitionResultList
}

interface SpeechRecognitionErrorEvent {
  readonly error: string
  readonly message?: string
}
