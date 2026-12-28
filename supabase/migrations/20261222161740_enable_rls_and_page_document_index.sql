ALTER TABLE "public"."CarouselImage" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."ContentPost" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."PageContent" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."PageDocument" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."Product" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."VolunteerApplication" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."contactMessage" ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS "PageDocument_pageContentId_idx" ON "public"."PageDocument"("pageContentId");
