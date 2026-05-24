import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import Container from '../common/Container'

const faqs = [
  {
    question: 'What services does Lazy Developer provide?',
    answer:
      'We provide software development, cloud infrastructure, AI solutions, VPS services, scalable enterprise systems, and industry-focused learning programs.',
  },
  {
    question: 'Do you work with startups and modern businesses?',
    answer:
      'Yes. We work with startups, creators, enterprises, and growing companies to build scalable digital products and future-ready technology solutions.',
  },
  {
    question: 'Do you provide custom software solutions?',
    answer:
      'Absolutely. Every business has unique requirements, so we create custom applications, enterprise systems, cloud platforms, and tailored digital experiences.',
  },
  {
    question: 'Which technologies do you use?',
    answer:
      'We work with modern technologies including React, Node.js, Next.js, cloud infrastructure, DevOps systems, AI integrations, and scalable backend architecture.',
  },
  {
    question: 'Do you provide mentorship and training programs?',
    answer:
      'Yes. Our mentorship and training programs focus on practical learning, real-world development, and industry-ready engineering skills.',
  },
]

const FaqItem = ({ item, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between py-8 text-left transition-colors hover:text-gray-600"
      >
        <h3 className="pr-8 text-[20px] font-medium tracking-tight text-[#0f172a] md:text-[24px]">
          {item.question}
        </h3>
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white transition-all duration-300">
          {isOpen ? (
            <Minus size={18} className="text-[#0f172a]" />
          ) : (
            <Plus size={18} className="text-[#0f172a]" />
          )}
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-[400px] pb-8 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="max-w-3xl text-left text-[16px] leading-[1.8] text-gray-600 md:text-[18px]">
          {item.answer}
        </p>
      </div>
    </div>
  )
}

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section className="w-full overflow-hidden bg-[#f7f7f5] py-28 md:py-40">
      <Container>
        {/* =========================
            CENTERED HEADING
        ========================= */}
        <div className="mb-16 flex min-h-[40vh] w-full flex-col items-center justify-center text-center md:mb-28 md:min-h-[50vh]">
          <p className="text-[12px] font-semibold tracking-[0.35em] text-gray-500 uppercase">
            Support & Answers
          </p>

          <h2 className="mt-6 max-w-4xl text-5xl leading-[0.95] font-bold tracking-tight text-[#0f172a] md:text-7xl">
            Frequently Asked Questions
          </h2>
        </div>

        {/* =========================
            FAQ LIST
        ========================= */}
        <div className="mx-auto w-full max-w-4xl">
          <div className="flex flex-col border-t border-gray-200">
            {faqs.map((item, index) => (
              <FaqItem
                key={index}
                item={item}
                isOpen={activeIndex === index}
                onClick={() => toggleFaq(index)}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default FaqSection