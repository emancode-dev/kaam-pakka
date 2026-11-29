import { Component } from 'react';
import { withTranslation } from 'react-i18next';

class ErrorBoundaryInner extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    const { t } = this.props;
    if (this.state.hasError) {
      return (
        <div className="min-h-dvh bg-[#FFF8EC] p-6 flex items-center justify-center">
          <div className="max-w-md w-full rounded-2xl p-6 bg-[#FEE2E2] border-2 border-[#D9381E] text-center">
            <h1 className="text-2xl font-extrabold text-[#B91C1C] mb-2">
              {t('app.errorTitle')}
            </h1>
            <p className="text-base text-[#1B1F22] mb-5">
              {t('app.errorMessage')}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="tap-target px-6 py-3 rounded-xl bg-[#D9381E] text-white font-bold text-base cursor-pointer"
            >
              {t('app.retry')}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default withTranslation()(ErrorBoundaryInner);
