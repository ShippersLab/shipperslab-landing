import { createServiceRoute } from "@/components/sections/service-page/route";

const route = createServiceRoute("sistemas-de-gestion");

export const generateMetadata = route.generateMetadata;

export default route.Page;
