import { Component, type ErrorInfo, type ReactNode } from 'react';
import { SpiderEmblemSvg } from './WebGraphics';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Keep production diagnostics concise and safe without leaking user data
    console.error('UI ErrorBoundary caught an error:', error, info.componentStack);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex min-h-screen flex-col items-center justify-center bg-[#071426] px-6 text-center text-[#F5F5F5] halftone-dark"
        >
          <SpiderEmblemSvg
            className="h-20 w-20"
            bodyColor="#F5F5F5"
            accentColor="#E62429"
          />
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-[#E62429]">
            Signal Interrupted
          </p>
          <h1 className="mt-2 font-display text-5xl font-black uppercase tracking-[0.02em]">
            Something Went Off-Script
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#F5F5F5]/80">
            An unexpected display error occurred. Reload the page to jump back into the story.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="mt-6 min-h-[46px] border-2 border-[#071426] bg-[#E62429] px-6 py-2.5 font-display text-xl font-extrabold uppercase tracking-[0.08em] text-[#F5F5F5] comic-shadow-ink hover:bg-[#c81c21] transition-colors cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
