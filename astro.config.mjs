// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://blog.teachclaw.app',
  integrations: [
    starlight({
      title: {
        'zh-CN': 'TeachClaw 工程笔记',
        en: 'TeachClaw Engineering',
      },
      description:
        'Building the harness for child-companion agents — runtime, behavior calibration, evaluation, evolution.',
      defaultLocale: 'root',
      locales: {
        root: { label: '简体中文', lang: 'zh-CN' },
        en: { label: 'English', lang: 'en' },
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/mrzch03/teachclaw-blog',
        },
      ],
      customCss: ['./src/styles/custom.css'],
      editLink: {
        baseUrl:
          'https://github.com/mrzch03/teachclaw-blog/edit/main/',
      },
      lastUpdated: true,
      sidebar: [
        {
          label: '序章',
          translations: { en: 'Foreword' },
          items: [
            {
              slug: 'intro',
              label: '为什么写这个 blog',
              translations: { en: 'Why this blog exists' },
            },
          ],
        },
        {
          label: 'I. Runtime 与编排',
          translations: { en: 'I. Runtime & Orchestration' },
          items: [
            {
              slug: 'runtime/claude-code',
              label: '为什么选 Claude Agent SDK 作 runtime',
              translations: { en: 'Why Claude Agent SDK is our agent runtime' },
            },
            {
              slug: 'runtime/three-layer-split',
              label: '容器外 vs 容器内：三层切分',
              translations: { en: 'Outside vs inside the container' },
            },
            {
              slug: 'runtime/bg-worker',
              label: 'bg-worker：重 IO 从主 turn 剥离',
              translations: { en: 'bg-worker: offloading heavy I/O' },
            },
          ],
        },
        {
          label: 'II. 行为校准',
          translations: { en: 'II. Behavior Calibration' },
          items: [
            {
              slug: 'behavior/overhear-companion',
              label: '旁听陪伴',
              translations: { en: 'The overhear companion' },
            },
            {
              slug: 'behavior/judge-silence',
              label: '让模型自己判静默',
              translations: { en: 'Letting the model judge silence' },
            },
          ],
        },
        {
          label: 'III. 评估',
          translations: { en: 'III. Evaluation' },
          items: [
            {
              slug: 'evaluation/substrate',
              label: 'Substrate + Evaluator：Agent 产品宪法',
              translations: {
                en: 'Substrate + Evaluator: an agent product constitution',
              },
            },
            {
              slug: 'evaluation/langfuse',
              label: 'Langfuse trace 是行为回放器',
              translations: { en: 'Langfuse trace as behavior replay' },
            },
          ],
        },
        {
          label: 'IV. 进化',
          translations: { en: 'IV. Evolution' },
          collapsed: true,
          items: [
            {
              label: '路线图',
              translations: { en: 'Roadmap' },
              slug: 'evolution/roadmap',
            },
          ],
        },
      ],
    }),
  ],
});
