import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section className="bg-gray-50 py-20 px-5">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-900">
            Contact Us
          </h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Have a question about an order or one of our products?
            We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div className="space-y-6">

            <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-sm border">
              <div className="bg-blue-100 p-3 rounded-xl">
                <MapPin className="text-blue-600" />
              </div>

              <div>
                <h3 className="font-semibold text-lg">
                  Address
                </h3>
                <p className="text-gray-600">
                  Imadol, Lalitpur, Nepal
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-sm border">
              <div className="bg-red-100 p-3 rounded-xl">
                <Mail className="text-red-500" />
              </div>

              <div>
                <h3 className="font-semibold text-lg">
                  Email
                </h3>
                <p className="text-gray-600">
                  support@electromandu.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-sm border">
              <div className="bg-green-100 p-3 rounded-xl">
                <Phone className="text-green-600" />
              </div>

              <div>
                <h3 className="font-semibold text-lg">
                  Phone
                </h3>
                <p className="text-gray-600">
                  +977 98123 45678
                </p>
              </div>
            </div>

          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl shadow-sm border p-8">

            <h3 className="text-2xl font-semibold mb-6">
              Send Message
            </h3>

            <form className="space-y-5">

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Name
                </label>

                <input
                  type="text"
                  placeholder="Your Name"
                  className="mt-2 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Message
                </label>

                <textarea
                  rows={5}
                  placeholder="Write your message..."
                  className="mt-2 w-full rounded-xl border px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button className="w-full rounded-xl bg-blue-600 py-3 text-white font-semibold hover:bg-blue-700 transition">
                Send Message
              </button>

            </form>

          </div>

        </div>
      </div>
    </section>
  );
}