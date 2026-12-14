import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  context?: string; // e.g. "BookDetail", "Checkout"
  resetKey?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorId: string;
}

/**
 * Production-grade Error Boundary.
 * Catches all render errors inside children so a single broken
 * component never produces a blank white screen for the user.
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null, errorId: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
      errorId: `ERR-${Date.now().toString(36).toUpperCase()}`,
    };
  }

  componentDidUpdate(prevProps: Props) {
    // Automatically clear error state when navigating to a different route
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, error: null, errorId: '' });
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // In production: send to error tracking service (Sentry, Datadog, etc.)
    console.error(`[ErrorBoundary:${this.props.context || 'App'}]`, {
      error: error.message,
      stack: info.componentStack,
    });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorId: '' });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4 py-28 text-center font-arabic">
          <div className="max-w-md w-full bg-white/95 backdrop-blur-xl border border-[#DCE6F7] rounded-3xl p-8 shadow-xl">
            <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4 border border-red-100">
              <AlertTriangle className="text-red-500" size={28} />
            </div>
            <h2 className="text-xl font-black text-[#0F2B6B] mb-2">
              حدث خطأ غير متوقع
            </h2>
            <p className="text-[#526582] text-sm mb-2">
              Something went wrong — {this.props.context || 'Page'}
            </p>
            {this.state.error?.message && (
              <p className="text-xs text-[#526582]/80 bg-[#EFF4FF] border border-[#DCE6F7] rounded-xl px-3 py-2 mb-3 font-mono break-all" dir="ltr">
                {this.state.error.message}
              </p>
            )}
            <p className="text-[#526582]/60 text-[11px] font-mono mb-6">{this.state.errorId}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={this.handleReset}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#0F2B6B] text-white rounded-full text-sm font-bold hover:bg-[#173D8C] transition-all"
              >
                <RefreshCw size={15} /> إعادة المحاولة
              </button>
              <a
                href="/"
                className="flex items-center gap-2 px-5 py-2.5 bg-[#EFF4FF] text-[#0F2B6B] border border-[#DCE6F7] rounded-full text-sm font-bold hover:border-[#D49B1A] transition-all"
              >
                <Home size={15} /> الرئيسية
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
