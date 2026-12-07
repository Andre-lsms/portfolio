import { projectaRobots } from "@andre-lsms/projecta-site/server";

export const revalidate = 3600;

export default function robots() {
  return projectaRobots();
}
