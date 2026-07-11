import { Component } from 'react';
import PageHero from './ui/PageHero';
import SpatialCard from './ui/SpatialCard';
import { bodyTextClass, pageStackClass, primaryButtonClass } from '../constants/theme';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('UI error boundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className={pageStackClass}>
          <PageHero
            eyebrow="Something went wrong"
            title="We hit an unexpected error"
            description="Refresh the page or return home. Your session data is still stored locally."
          />
          <SpatialCard className="mx-auto max-w-lg p-10 text-center">
            <p className={`mb-8 ${bodyTextClass}`}>
              An unexpected error occurred while rendering this page.
            </p>
            <button type="button" className={primaryButtonClass} onClick={() => window.location.assign('/')}>
              Return home
            </button>
          </SpatialCard>
        </div>
      );
    }

    return this.props.children;
  }
}
