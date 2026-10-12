import s from './EdgeLight.module.css'

// Визуальный слой свечения у края карточки (раздел 4.4). Родитель сам отвечает за --edge-color/
// --edge-sensitivity и пишет --edge-proximity/--cursor-angle из обработчика pointermove
export const EdgeLight = () => <span className={s.edgeLight} aria-hidden="true" />
