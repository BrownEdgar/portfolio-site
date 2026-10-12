export interface AwardEntry {
  id: string
  year: number
  title: string
  project: string
}

export const AWARDS: AwardEntry[] = [
  { id: 'aurora-2024', year: 2024, title: 'Best booking experience', project: 'Aurora' },
  {
    id: 'nimbus-2023',
    year: 2023,
    title: 'Design system of the year — shortlist',
    project: 'Nimbus',
  },
  { id: 'lumen-2022', year: 2022, title: 'Site of the day', project: 'Lumen' },
  { id: 'cobalt-2021', year: 2021, title: 'Best B2B product design', project: 'Cobalt' },
  { id: 'fathom-2020', year: 2020, title: 'Rising designer award', project: 'Fathom' },
]
