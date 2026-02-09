import { Button, Input, TextArea, Label } from "@heroui/react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="pt-32 pb-24 container mx-auto px-4">

        <div className="max-w-3xl mb-16">
          <h1 className="text-5xl font-bold mb-6 text-gray-900">Get in touch with us.</h1>
          <p className="text-xl text-gray-600 font-medium">
            Have questions about how ROAM360 can streamline your fleet management? <br />
            Our team is here to help you optimise your fleet operations with cutting-edge technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Info */}
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-normal text-gray-500 mb-2">Contact</h3>
              <a href="mailto:info@rearvisionsystems.com.au" className="block text-gray-900 underline mb-1">info@rearvisionsystems.com.au</a>
              <a href="tel:+61294183244" className="block text-gray-900">+61 2 9418 3244</a>
            </div>

            <div>
              <h3 className="text-xl font-normal text-gray-500 mb-2">Hours</h3>
              <p className="text-gray-900">Mon-Fri 8:30 am - 5:00 pm</p>
            </div>

            <div>
              <h3 className="text-xl font-normal text-gray-500 mb-2">Location</h3>
              <p className="text-gray-900">
                12/9-11 Chaplin Dr<br />
                Lane Cove West NSW 2066
              </p>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-gray-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-light text-rvs-green mb-8">Contact us</h3>
            <form className="space-y-5 space-x-4 flex flex-col">
              <Label htmlFor="first-name">First Name</Label>
              <Input
                id="first-name"
                aria-label="First name"
                placeholder="First name"
                variant="secondary"
                className="bg-white"
              />

              <Label htmlFor="last-name">Last Name</Label>
              <Input
                id="last-name"
                aria-label="Last name"
                placeholder="Last name"
                variant="secondary"
                className="bg-white"
              />
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                aria-label="Email"
                placeholder="Email"
                variant="secondary"
                className="bg-white"
                required
              />
              <Label htmlFor="message">Message</Label>
              <TextArea
                id="message"
                aria-label="Message"
                placeholder="Message"
                variant="secondary"
                rows={4}
                className="bg-white"
                required
              />

              <div className="flex justify-center pt-2">
                <Button className="bg-rvs-green text-white font-medium px-14 rounded-full">
                  Submit
                </Button>
              </div>
            </form>
          </div>
        </div>

      </section>
    </main>
  );
}