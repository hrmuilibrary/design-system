import { forwardRef } from 'react';
import { Construction } from 'lucide-react';
import { Empty } from '../Empty';
import { IconTile } from '../IconTile';
import { UNDER_CONSTRUCTION_TRANSLATIONS } from './UnderConstruction.i18n';
import type { UnderConstructionProps, UnderConstructionSize } from './UnderConstruction.types';

const illustrationSize: Record<UnderConstructionSize, 'lg' | 'xl'> = {
  lg: 'xl',
  sm: 'lg',
};

export const UnderConstruction = forwardRef<HTMLDivElement, UnderConstructionProps>(
  function UnderConstruction(
    { size = 'lg', locale = 'en-US', title, description, illustration, ...rest },
    ref,
  ) {
    const t = UNDER_CONSTRUCTION_TRANSLATIONS[locale];

    return (
      <Empty
        ref={ref}
        size={size}
        title={title ?? t.title}
        description={description ?? t.description}
        illustration={
          illustration ?? (
            <IconTile
              icon={Construction}
              tone="brand"
              shape="circle"
              size={illustrationSize[size]}
            />
          )
        }
        {...rest}
      />
    );
  },
);
