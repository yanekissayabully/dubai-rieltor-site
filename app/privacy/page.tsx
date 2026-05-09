import { Button } from "@/components/ui/button"
import { Building, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Privacy Policy Content */}
      <main className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold text-gray-900">Privacy Policy</h1>
            </div>

            <div className="prose prose-lg max-w-none space-y-8">
              <section className="space-y-4">
                <p>
                  The realtor: Assel Idenova (IIN: 970907400058) (hereinafter — “Operator”) respects the User's right
                  to privacy and endeavors to protect personal data,
                  which are processed in the provision of its services.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">1. General Provisions</h2>
                <p>
                  This Privacy Policy applies to all information that the Operator may receive about the User while using the website,
                  services, and products of the Operator.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">2. Categories of Personal Data</h2>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Full Name</li>
                  <li>Contact Phone Number</li>
                  <li>Email Address</li>
                  <li>Delivery Address (when placing an order)</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">3. Purposes of Personal Data Processing</h2>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Order processing and fulfillment;</li>
                  <li>Feedback;</li>
                  <li>Improving service quality;</li>
                  <li>Compliance with legal requirements.</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">4. Consent to Data Processing</h2>
                <p>
                  The transfer of your data through the forms on the website is considered the User's consent
                  to the processing of personal data.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">5. Mailing and Notifications</h2>
                <p>
                  The Operator also has the right to send the User notifications about new products and
                  services, special offers, and various events. The User can always
                  refuse to receive informational messages by sending a letter to the Operator at the email address
                  &nbsp;
                  <a href="mailto:assel.idenova@gmail.com" className="text-rose-500 underline">
                    assel.idenova@gmail.com
                  </a>{' '}
                  with the subject
                  &nbsp;«Refusal of notifications about new products and services and special offers».
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">6. Transfer of Data to Third Parties</h2>
                <p>
                  Personal data is not transferred to third parties, except in cases provided for by law or necessary for the fulfillment of an order (for example, to a delivery service).
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">7. Storage and Protection</h2>
                <p>
                  The Operator applies the necessary organizational and technical measures to protect
                  personal data from unauthorized access, alteration, disclosure,
                  or destruction.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">8. Changes to the Policy</h2>
                <p>
                  The Operator reserves the right to make changes to this Policy. The current
                  version is posted on this page.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
    </div>
  )
}