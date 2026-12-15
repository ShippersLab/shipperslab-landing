import { createServiceRoute } from "@/components/sections/service-page/route";

const route = createServiceRoute("integraciones");

export const generateMetadata = route.generateMetadata;

export default route.Page;
