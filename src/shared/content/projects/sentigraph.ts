import type { Project } from '../types'

export const sentigraph: Project = {
  slug: 'sentigraph',
  title: 'Sentigraph AI',
  subtitle: 'A report and analytics platform for sentiment and emotional context',
  company: 'VECTO Digital',
  type: 'AI analytics platform',
  year: 2025,
  order: 6,
  accent: '#5fa81a',
  cover: {
    src: '/media/sentigraph/sentigraph-cover.webp',
    alt: 'Sentigraph AI report in the light theme',
    width: 1024,
    height: 668,
  },
  blocks: [
    {
      type: 'hero',
      src: '/media/sentigraph/report-dark-hero.jpg',
      alt: 'Emotional analysis and aspects table in the Sentigraph AI report',
      width: 2048,
      height: 1336,
    },
    {
      type: 'intro',
      summary:
        'Sentigraph AI is a report and analytics platform that analyzes sentiment and emotional context in text data. Beyond numeric reports, it shows how people feel, not only what they did.',
      role: 'Frontend & Mobile Developer',
      team: ['Frontend Engineering', 'Backend Engineering', 'AI Engineering', 'Product Design'],
      deliverables: [
        'Web platform',
        'Admin panel with role-based access',
        'Sentiment analysis reports',
        'AI assistant',
      ],
    },
    { type: 'heading', level: 1, text: 'Context' },
    {
      type: 'text',
      text: 'Numbers alone rarely explain a change in customer or employee mood. The client needed to classify sentiment and find trends in large volumes of unstructured text (reviews, feedback, social media posts) and present the result in a form a decision-maker can read.',
    },
    { type: 'heading', level: 2, text: 'Sentiment analysis reports' },
    {
      type: 'text',
      text: 'A report has several sections with charts and heatmaps. Emotional analysis splits snippets into negative and positive sides across paired dimensions such as health, safety, tensions and treatment, and the aspects table shows how each topic is distributed from very negative to very positive.\n\nThe same data is available in light and dark themes.',
    },
    {
      type: 'image-full',
      variant: 'capped',
      src: '/media/sentigraph/report-dark.jpg',
      alt: 'Sentigraph AI report in the dark theme',
      width: 1024,
      height: 668,
    },
    {
      type: 'image-full',
      variant: 'capped',
      src: '/media/sentigraph/report-light.jpg',
      alt: 'Sentigraph AI report in the light theme',
      width: 1024,
      height: 668,
    },
    {
      type: 'image-grid',
      items: [
        {
          src: '/media/sentigraph/report-sentiment-dark.jpg',
          alt: 'Review sentiment distribution with a list of mixed reviews, dark theme',
          width: 1024,
          height: 668,
        },
        {
          src: '/media/sentigraph/report-sentiment-light.jpg',
          alt: 'Review sentiment distribution with a list of mixed reviews, light theme',
          width: 1024,
          height: 668,
        },
        {
          src: '/media/sentigraph/report-light-2.jpg',
          alt: 'Another section of the report in the light theme',
          width: 1024,
          height: 668,
        },
      ],
    },
    { type: 'heading', level: 2, text: 'Admin panel with role-based access' },
    {
      type: 'text',
      text: 'Roles control access to reports, data sources and AI tools. Source data is organized in folders, uploaded as files with visible progress and tracked in a download history, so every report can be traced back to its input.',
    },
    {
      type: 'image-full',
      variant: 'capped',
      src: '/media/sentigraph/data-files-dark.jpg',
      alt: 'Data files screen with folders in grid view',
      width: 1024,
      height: 668,
    },
    {
      type: 'image-grid',
      items: [
        {
          src: '/media/sentigraph/file-upload-dark.jpg',
          alt: 'File list with an upload progress panel',
          width: 1024,
          height: 650,
        },
        {
          src: '/media/sentigraph/sign-in-light.jpg',
          alt: 'Sign-in screen for existing users',
          width: 1024,
          height: 668,
        },
      ],
    },
    { type: 'heading', level: 2, text: 'AI assistant and sentiment engine' },
    {
      type: 'text',
      text: 'A sentiment analysis engine classifies text and finds trends, and an AI assistant helps interpret emotional signals. Prompt engineering and model tuning keep results consistent between runs.\n\nThe platform integrates OpenAI models and self-hosted models behind a Node.js backend with its own analytics and report logic.',
    },
    { type: 'spacer', size: 'lg' },
  ],
}
