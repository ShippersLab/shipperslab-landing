import { createServiceRoute } from "@/components/sections/service-page/route";

const route = createServiceRoute("bots-con-ia");

export const generateMetadata = route.generateMetadata;

export default route.Page;
