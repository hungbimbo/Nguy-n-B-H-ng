import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Application error caught by ErrorBoundary:', error, errorInfo);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-neutral-50 text-neutral-950 flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-neutral-200 rounded-2xl p-8 space-y-4">
            <p className="text-sm font-medium text-blue-700">Thông báo hệ thống</p>
            <h1 className="text-2xl font-bold tracking-tight text-neutral-950">
              Đã xảy ra gián đoạn khi tải dữ liệu
            </h1>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Vui lòng tải lại trang hoặc kiểm tra quyền truy cập dữ liệu. Nếu bạn là quản trị viên, hãy đăng nhập lại bằng tài khoản Google quản trị.
            </p>
            {this.state.errorMessage && (
              <pre className="text-xs font-mono bg-neutral-100 text-neutral-700 p-3 rounded-lg overflow-x-auto">
                {this.state.errorMessage}
              </pre>
            )}
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium text-white bg-neutral-950 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
            >
              Tải lại trang
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
