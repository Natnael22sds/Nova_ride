export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-50/80 backdrop-blur-sm border border-blue-200/50 rounded-full px-4 py-1.5 mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-blue-700">About NovaRide</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
            Our Policies
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Committed to providing transparent, reliable, and professional transportation services across Nova Scotia.
          </p>
        </div>

        {/* Company Overview */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100/50 p-6 sm:p-8 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
            About NovaRide
          </h2>
          <p className="text-gray-600 leading-relaxed">
            NovaRide is a premier taxi and transportation service operating across Nova Scotia. 
            We are dedicated to providing safe, reliable, and comfortable rides for all our customers. 
            Our professional drivers and modern fleet ensure that you reach your destination on time, 
            every time.
          </p>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">500+</div>
              <div className="text-xs text-gray-500">Happy Riders</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">5★</div>
              <div className="text-xs text-gray-500">Average Rating</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">24/7</div>
              <div className="text-xs text-gray-500">Support Available</div>
            </div>
            <div className="text-center p-3 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">100%</div>
              <div className="text-xs text-gray-500">On-Time Arrival</div>
            </div>
          </div>
        </div>

        {/* Policies Grid */}
        <div className="space-y-6">
          {/* Refund Policy */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100/50 overflow-hidden">
            <div className="p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center shadow-lg shadow-red-500/20">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900">Refund Policy</h3>
                  <div className="mt-3 space-y-2 text-gray-600 text-sm leading-relaxed">
                    <div className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <p><span className="font-semibold">Full Refund:</span> Full refunds are available for cancellations made more than 1 hour before the scheduled pickup time.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <p><span className="font-semibold">No-Show Policy:</span> If the passenger is not present at the pickup location within 15 minutes of the scheduled time, the booking will be considered a no-show and no refund will be issued.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <p><span className="font-semibold">Refund Processing:</span> Refunds are processed within 5-7 business days and will be credited to the original payment method.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cancellation Policy */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100/50 overflow-hidden">
            <div className="p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900">Cancellation Policy</h3>
                  <div className="mt-3 space-y-2 text-gray-600 text-sm leading-relaxed">
                    <div className="flex items-start gap-2">
                      <span className="text-orange-500 font-bold">•</span>
                      <p><span className="font-semibold">Free Cancellation:</span> Cancel your booking up to 1 hour before pickup at no charge.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-orange-500 font-bold">•</span>
                      <p><span className="font-semibold">Driver Dispatch:</span> Once a driver has been dispatched to your location, cancellation fees may apply.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Safety & Security Policy */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100/50 overflow-hidden">
            <div className="p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/20">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900">Safety & Security Policy</h3>
                  <div className="mt-3 space-y-2 text-gray-600 text-sm leading-relaxed">
                    <div className="flex items-start gap-2">
                      <span className="text-green-500 font-bold">•</span>
                      <p><span className="font-semibold">Licensed Drivers:</span> All our drivers are fully licensed, insured, and background-checked.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-green-500 font-bold">•</span>
                      <p><span className="font-semibold">Vehicle Inspections:</span> All vehicles undergo regular safety inspections and maintenance.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-green-500 font-bold">•</span>
                      <p><span className="font-semibold">GPS Tracking:</span> All rides are GPS-tracked for safety and security.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-green-500 font-bold">•</span>
                      <p><span className="font-semibold">Clean Vehicles:</span> All vehicles are sanitized and cleaned before each trip.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

 {/* Contact & Support */}
<div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50/50 rounded-2xl p-6 sm:p-8 border border-blue-100/50">
  <div className="text-center">
    <h3 className="text-lg font-bold text-gray-900 mb-2">Need Help?</h3>
    <p className="text-sm text-gray-600 mb-4">
      If you have any questions about our policies or need assistance with your booking,
      our support team is available 24/7 to help you.
    </p>

    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
      <a
        href="tel:+19028802719"
        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors duration-200"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.5a1 1 0 01-.5 1.21l-2.2 1.1a16.04 16.04 0 007.46 7.46l1.1-2.2a1 1 0 011.21-.5l4.5 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C10.3 21 3 13.7 3 4V5z"
          />
        </svg>
        Call Support
      </a>

      <span className="text-sm text-gray-400">or</span>

      <a
        href="mailto:Roberakaba000@gmail.com"
        className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
      >
        Roberakaba000@gmail.com
      </a>
    </div>
  </div>
</div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-gray-400">
          <p>NovaRide • Reliable Transportation Across Nova Scotia</p>
          <p className="mt-1">Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>
      </div>
    </div>
  );
}