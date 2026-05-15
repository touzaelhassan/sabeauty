import BookingWizard from '../components/booking/BookingWizard'

export default function BookPage() {
  return (
    <main id="contenu-principal" className="flex-1 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-2xl">
        <BookingWizard />
      </div>
    </main>
  )
}
