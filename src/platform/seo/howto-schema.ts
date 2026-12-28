/**
 * Shared pure Schema.org HowTo JSON-LD node builder for visual step guides.
 * Keeps structured data synchronized with each tool's local guide assets and copy.
 */

import { FOUNDER_PROFILE } from '../../config/author';
import type { GuideStepAssetSpec, VisualGuideCopy } from '../../components/tools/ToolStepGuide';

export interface HowToSchemaOptions {
  readonly cleanOrigin: string;
  readonly pageUrl: string;
  readonly inLanguage: string;
  readonly toolName: string;
  readonly assets: readonly GuideStepAssetSpec[];
  readonly guide: VisualGuideCopy;
  readonly totalTime?: string;
}

export function buildHowToSchemaNode(options: HowToSchemaOptions): Record<string, unknown> {
  const { cleanOrigin, pageUrl, inLanguage, toolName, assets, guide, totalTime = 'PT2M' } = options;

  const steps = assets.map((asset) => {
    const copy = guide.steps.find((s) => s.stepNumber === asset.stepNumber);
    return {
      '@type': 'HowToStep',
      position: asset.stepNumber,
      name: copy?.title ?? `Step ${asset.stepNumber}`,
      text: copy ? `${copy.summary} ${copy.proTipLabel}: ${copy.proTip}` : '',
      url: `${pageUrl}#${asset.anchorId}`,
      image: {
        '@type': 'ImageObject',
        url: `${cleanOrigin}${asset.imagePath}`,
        width: asset.width,
        height: asset.height,
        caption: copy?.caption ?? '',
      },
    };
  });

  const leadAsset = assets[0];

  return {
    '@type': 'HowTo',
    '@id': `${pageUrl}#howto`,
    name: guide.heading,
    description: guide.intro,
    inLanguage,
    totalTime,
    author: {
      '@type': 'Person',
      '@id': `${cleanOrigin}/${FOUNDER_PROFILE.idFragment}`,
      name: FOUNDER_PROFILE.name,
      url: `${cleanOrigin}/about/${FOUNDER_PROFILE.idFragment}`,
    },
    tool: [
      {
        '@type': 'HowToTool',
        name: toolName,
      },
    ],
    ...(leadAsset
      ? {
          image: {
            '@type': 'ImageObject',
            url: `${cleanOrigin}${leadAsset.imagePath}`,
            width: leadAsset.width,
            height: leadAsset.height,
          },
        }
      : {}),
    step: steps,
  };
}
