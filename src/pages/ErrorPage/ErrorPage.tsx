import { ErrorWidget } from '@/widgets/error/ErrorWidget';
import { isRouteErrorResponse, useRouteError } from 'react-router-dom';

export const ErrorPage = () => {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <ErrorWidget
        prefixChildren={<span>{error.status}</span>}
        errorMessage={error.statusText}
        description={`Something went wrong trying access the resource. Return to the Explorer to continue.`}
      />
    );
  }

  return (
    <ErrorWidget
      errorMessage={error instanceof Error ? error.message : 'Unknown error'}
      description={`${
        error instanceof Error ? error.message : 'An unknown error occurred'
      }. Return to the Explorer to continue.`}
    />
  );
};
