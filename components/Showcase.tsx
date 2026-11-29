import Image from "next/image";
import AppleBadge from "@/public/appstore-badge.svg";
import GoogleBadge from "@/public/googleplay-badge.png";
import QuranImage from "@/public/quran.png";
import AudioImage from "@/public/audio.png";
import PrayingTimeImage from "@/public/prayertime.png";
import PrayingImage from "@/public/praying.png";
import Showcase3 from "@/public/showcase/showcase3.png";
import Showcase4 from "@/public/showcase/showcase4.png";
import Showcase7 from "@/public/showcase/showcase7.png";
import Showcase8 from "@/public/showcase/showcase8.png";




export default function Showcase() {
  return (
    <>
      {/* Hero Section */}
      <section className="px-4 md:px-8 py-12 md:py-20 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          <div>
            <p className="flex items-center gap-2 text-sm text-gray-500 mb-4 uppercase tracking-wide">
              <Image
                src={QuranImage}
                alt="Quran icon"
                width={20}
                height={20}
                className="h-5 w-5"
              />
              Islamic Learning • iOS & Android App
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Read, learn, and grow in your deen every day.
            </h1>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Ar-Rashad brings guided Islamic courses, the Qur&apos;an, trusted
              reciters, and daily duas, together in one app. So you can learn at
              your own pace, wherever you are.
            </p>

            <div className="flex flex-row flex-wrap items-center gap-4 mb-4">
              <a
                href="https://play.google.com/store/apps/details?id=com.geodevcode.rashad"
                aria-label="Download on the App Store"
                className="inline-block h-13 transition hover:opacity-80"
              >
                <Image
                  src={AppleBadge}
                  alt="Download on the App Store"
                  width={155}
                  height={52}
                  className="h-full w-auto"
                />
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.geodevcode.rashad"
                aria-label="Get it on Google Play"
                className="inline-block h-13 transition hover:opacity-80"
              >
                <Image
                  src={GoogleBadge}
                  alt="Get it on Google Play"
                  width={174}
                  height={52}
                  className="h-full w-auto"
                />
              </a>
            </div>
            <p className="text-sm text-gray-500">
              iOS & Android • Offline-friendly Recitations • Learn Anywhere
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <Image
              src={Showcase3}
              alt="Ar-rashad app phone mockup"
              width={250}
              height={250}
              className="w-full max-w-sm md:max-w-xs"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-8 md:px-8 py-16 md:py-24 max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
          Everything you need to learn and connect with the Qur&apos;an
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Feature 1 */}
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Image
                src={PrayingTimeImage}
                alt="prayer time icon"
                width={64}
                height={64}
                className="h-16 w-16"
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Guided Courses
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Learn from structured Islamic courses and a growing library, at a
              pace that suits you.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Image
                src={QuranImage}
                alt="Quran icon"
                width={64}
                height={64}
                className="h-16 w-16"
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Qur&apos;an Reader
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Read every surah with a clean, distraction-free reader designed
              for daily recitation.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Image
                src={AudioImage}
                alt="Audio icon"
                width={64}
                height={64}
                className="h-16 w-16"
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Trusted Reciters
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Listen to your favorite reciters with background audio playback,
              wherever you are.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Image
                src={PrayingImage}
                alt="Prayer time icon"
                width={64}
                height={64}
                className="h-16 w-16"
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Daily Duas
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Access authentic duas for every moment of your day, organized and
              easy to find.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Play Section */}
      <section className="px-4 md:px-8 py-16 md:py-24 max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
          Built for consistent, everyday learning
        </h2>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-12">
          {/* Quick Feature 1 */}
          <div>
            <h3 className="text-xl font-semibold text-emerald-600 mb-3">
              Islamic Calendar
            </h3>
            <p className="text-gray-600">
              Keep track of important Islamic dates and stay on top of your
              learning schedule.
            </p>
          </div>

          {/* Quick Feature 2 */}
          <div>
            <h3 className="text-xl font-semibold text-emerald-600 mb-3">
              Personalized Learning
            </h3>
            <p className="text-gray-600">
              Save your progress, pick up where you left off, and get
              recommendations tailored to you.
            </p>
          </div>

          {/* Quick Feature 3 */}
          <div>
            <h3 className="text-xl font-semibold text-emerald-600 mb-3">
              Reminders & Notifications
            </h3>
            <p className="text-gray-600">
              Gentle reminders to keep your recitation, duas, and courses part
              of your daily routine.
            </p>
          </div>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg max-w-5xl mx-auto">
          <p className="text-gray-700 italic">
            Ar-Rashad is designed to make Islamic learning simple and consistent
            — a companion for your Qur&apos;an, duas, and studies, wherever life
            takes you.
          </p>
        </div>
      </section>

      {/* Screenshots Section */}
      <section className="px-4 md:px-8 py-16 md:py-24 max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
          In-App preview
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {/* Screenshot placeholders */}
          {[
            { label: "Onboarding", imageUrl: Showcase3 },
            { label: "Home", imageUrl: Showcase8 },
            { label: "Explore Library", imageUrl: Showcase7 },
            { label: "Learn", imageUrl: Showcase4 },
          ].map((screen, idx) => (
            <div key={idx} className="text-center">
              <div className="rounded-3xl lg:aspect-[9/19] mb-2 flex items-center justify-center">
                <Image
                  src={screen.imageUrl}
                  alt="Ar-rashad app showcase image"
                  width={200}
                  height={200}
                  className="-full"
                />
              </div>
              <p className="text-gray-600 text-sm">{screen.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Made with Care Section */}
      <section className="px-4 md:px-8 py-16 md:py-24 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
          Built for modern Islamic learning
        </h2>
        <p className="text-lg text-gray-600 leading-relaxed">
          Ar-Rashad brings the Qur&apos;an, reciters, duas, and guided courses
          into one thoughtfully designed app. It&apos;s built for Muslims who
          want a reliable companion for daily recitation and learning, with a
          simple, distraction-free experience on the go.
        </p>
      </section>
    </>
  );
}
