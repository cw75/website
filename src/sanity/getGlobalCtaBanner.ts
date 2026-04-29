import { homepage } from '@/config/content';
import { sanityClient } from '@/sanity/client';

export async function getGlobalCtaBanner() {
  const cms = await sanityClient.fetch(
    `*[_type == "homePage" && _id == $id][0]{ ctaBanner }`,
    { id: 'singleton-homePage' }
  );

  return {
    ...homepage.ctaBanner,
    ...(cms?.ctaBanner ?? {}),
    approachSteps: cms?.ctaBanner?.approachSteps?.length
      ? cms.ctaBanner.approachSteps
      : homepage.ctaBanner.approachSteps,
  };
}
