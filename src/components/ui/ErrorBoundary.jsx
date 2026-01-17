import React, { Component } from 'react';
import Button from './Button';
import Icon from './Icon';
import PropTypes from 'prop-types';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error,
      errorInfo,
    });
    
    // Log error to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('ErrorBoundary caught an error:', error, errorInfo);
    }

    // TODO: Log to error reporting service in production
    // logErrorToService(error, errorInfo);
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
    
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    const { hasError, error } = this.state;
    const { 
      children, 
      fallback,
      showDetails = process.env.NODE_ENV === 'development',
    } = this.props;

    if (hasError) {
      // Custom fallback provided
      if (fallback) {
        return typeof fallback === 'function' 
          ? fallback({ error, resetError: this.handleReset })
          : fallback;
      }

      // Default error UI
      return (
        <div className="min-h-[400px] flex items-center justify-center p-6">
          <div className="max-w-md text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon name="warning" size="xl" className="text-red-600" />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Đã xảy ra lỗi
            </h2>
            
            <p className="text-gray-600 mb-6">
              Xin lỗi, có lỗi xảy ra khi tải trang. Vui lòng thử lại.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={this.handleReset}
                variant="accent"
                icon="refresh"
              >
                Thử lại
              </Button>
              
              <Button
                onClick={this.handleReload}
                variant="secondary"
                icon="externalLink"
              >
                Tải lại trang
              </Button>
            </div>

            {/* Error details for development */}
            {showDetails && error && (
              <div className="mt-8 p-4 bg-gray-50 rounded-lg text-left">
                <details className="cursor-pointer">
                  <summary className="text-sm font-medium text-gray-700">
                    Chi tiết lỗi (Development)
                  </summary>
                  <pre className="mt-2 text-xs text-red-600 whitespace-pre-wrap overflow-auto max-h-48">
                    {error.toString()}
                    {this.state.errorInfo?.componentStack}
                  </pre>
                </details>
              </div>
            )}
          </div>
        </div>
      );
    }

    return children;
  }
}

ErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired,
  fallback: PropTypes.oneOfType([PropTypes.node, PropTypes.func]),
  onReset: PropTypes.func,
  showDetails: PropTypes.bool,
};

// Higher-order component for easy usage
export const withErrorBoundary = (Component, errorBoundaryProps) => {
  const WrappedComponent = (props) => (
    <ErrorBoundary {...errorBoundaryProps}>
      <Component {...props} />
    </ErrorBoundary>
  );
  
  WrappedComponent.displayName = `withErrorBoundary(${
    Component.displayName || Component.name || 'Component'
  })`;
  
  return WrappedComponent;
};

export default ErrorBoundary;