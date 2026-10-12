import { AWARDS } from '@/shared/content/awards'
import { UI_COPY } from '@/shared/content/ui-copy'

import s from './AwardsApp.module.css'

// Окно Awards — таблица год/награда/проект (раздел 5)
export const AwardsApp = () => (
  <table className={s.table}>
    <thead>
      <tr>
        <th scope="col">{UI_COPY.desktop.apps.awards.yearHeader}</th>
        <th scope="col">{UI_COPY.desktop.apps.awards.titleHeader}</th>
        <th scope="col">{UI_COPY.desktop.apps.awards.projectHeader}</th>
      </tr>
    </thead>
    <tbody>
      {AWARDS.map((award) => (
        <tr key={award.id}>
          <td>{award.year}</td>
          <td>{award.title}</td>
          <td>{award.project}</td>
        </tr>
      ))}
    </tbody>
  </table>
)
