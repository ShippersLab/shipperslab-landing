import { createServiceRoute } from "@/components/sections/service-page/route";

const route = createServiceRoute("webs-y-catalogos");

export const generateMetadata = route.generateMetadata;

export default route.Page;
