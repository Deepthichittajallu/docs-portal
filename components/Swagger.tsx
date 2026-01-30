'use client';

import dynamic from 'next/dynamic';
import 'swagger-ui-react/swagger-ui.css';

const SwaggerUI = dynamic(() => import('swagger-ui-react'), { ssr: false });

export function SwaggerWrapper({ specUrl }: { specUrl: string }) {
    return (
        <div className="swagger-container bg-white dark:bg-white rounded-lg p-4">
            <SwaggerUI url={specUrl} />
        </div>
    );
}
