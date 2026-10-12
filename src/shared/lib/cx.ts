import clsx from 'clsx'
import type { ClassValue } from 'clsx'

// Единственная точка входа для условных классов в проекте — только объектный синтаксис clsx
export const cx = (...inputs: ClassValue[]): string => clsx(...inputs)
