import { createServiceRoute } from "@/components/sections/service-page/route";

const route = createServiceRoute("productos-digitales");

export const generateMetadata = route.generateMetadata;

export default route.Page;
