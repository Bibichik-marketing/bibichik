import {CateringContent} from '@/components/catering-content';
import {cateringCopy} from '@/lib/catering';
import {pageMetadata} from '@/lib/i18n';
export const metadata=pageMetadata('en',cateringCopy.en.metaTitle,'/catering');
export default function Page(){return <CateringContent locale="en"/>}
