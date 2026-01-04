import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const AboutFAQ = () => {
  return (
    <section className="py-24 bg-[#FAFAFA]">
      <div className="max-w-4xl mx-auto px-6">

        {/* Heading */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight">
            Everything You Should Know
          </h2>
          <p className="mt-4 text-black/60 text-base">
            Straight answers. No marketing fluff.
          </p>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="w-full">

          <AccordionItem value="item-1">
            <AccordionTrigger>
              What is TDA Collections?
            </AccordionTrigger>
            <AccordionContent>
              TDA Collections is a modern streetwear brand focused on premium
              fabrics, bold silhouettes, and limited-edition drops.
              We design for people who value identity over trends.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger>
              Are your drops limited?
            </AccordionTrigger>
            <AccordionContent>
              Yes. Every drop is produced in limited quantities.
              Once a piece sells out, it is never restocked.
              This keeps our collections exclusive and intentional.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger>
              How does sizing work?
            </AccordionTrigger>
            <AccordionContent>
              Our fits are inspired by modern street silhouettes.
              Most pieces are relaxed or oversized.
              For a true streetwear look, we recommend sizing up.
              A detailed size guide is available on each product page.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4">
            <AccordionTrigger>
              Where are your products made?
            </AccordionTrigger>
            <AccordionContent>
              Our garments are produced with trusted manufacturing partners
              using high-quality fabrics and strict quality checks.
              We prioritize durability, comfort, and finish.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5">
            <AccordionTrigger>
              Who is TDA made for?
            </AccordionTrigger>
            <AccordionContent>
              TDA is for creators, athletes, builders, and individuals
              who move with confidence and don’t seek validation.
              If you believe mindset matters more than approval — this is for you.
            </AccordionContent>
          </AccordionItem>

        </Accordion>
      </div>
    </section>
  );
};

export default AboutFAQ;
