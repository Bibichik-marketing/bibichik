import type {NextConfig} from 'next';

const config:NextConfig={
 trailingSlash:true,
 // Photos are already compressed in public/assets. Serve them directly so
 // image display does not depend on the runtime image optimizer.
 images:{unoptimized:true},
};
export default config;
