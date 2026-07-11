import { memo } from 'react';
import { panelClass } from '../../constants/theme';

function SpatialCard({ children, className = '', hover = false, as: Component = 'div', ...props }) {
  const classes = `${hover ? 'spatial-panel spatial-panel-hover spatial-inset' : panelClass} ${className}`.trim();

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}

export default memo(SpatialCard);
