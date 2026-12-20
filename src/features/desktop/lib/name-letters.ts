export interface NameLetter {
  id: string
  char: string
  // Сквозной номер буквы по всему имени: по нему выбирается, на какой букве сейчас бежит линия
  index: number
  // Последние буквы имени залиты градиентом, остальные — только контур
  isTail: boolean
}

export interface NameLine {
  word: string
  letters: NameLetter[]
}

export const buildNameLines = (name: string, tailLetters: number): NameLine[] => {
  const words = name.split(' ')
  let offset = 0
  return words.map((word, wordIndex) => {
    const letters = [...word].map(
      (char, position): NameLetter => ({
        id: `${word}-${position}`,
        char,
        index: offset + position,
        isTail: wordIndex === words.length - 1 && position >= word.length - tailLetters,
      }),
    )
    offset += letters.length
    return { word, letters }
  })
}
