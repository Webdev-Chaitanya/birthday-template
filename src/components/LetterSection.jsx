import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'

const letter = [
  'Dear Snehall(maauu),',
  'Today is all about celebrating your special day.',
  "It's been 105 days since we met, and from that day onwards, our beautiful journey began. I honestly never imagined how you would become such an important part of my life. 🥹❤️",
  "Honestly, the time we spent together in Matheran was one of the best moments we've shared. 🌿❤️ It was that very day when I started liking you, mainly because of your nature, the way you talk, and the person you are. 🫶",
  "During these days, I got to know you better. You're mature enough to handle every situation, but at the same time, you're my favourite cartoon, jichyasobat mala ayushyabhar rahaychay! 😂❤️",
  "You're beautiful, both by heart and looks. Smart, honest, understanding, a little angry 😤, but somewhere I know you're extremely soft from inside. Sarvansamor ekdum hard show kartes, but actually tu khup soft-hearted ahes. 🥰 And you're so calm in your own way. ❤️",
  "One important thing I really admire about you is that you enjoy your life the way you want. You don't try to be someone else, and that's what makes you so different from others. And the way you understand people, that quality is just insane! ❤️✨",
  "We've had so many good and bad moments, and many more are yet to come, but one thing I always want to remain the same is our bond. And now finally, I get to call you my better half, my partner and my wife. 🥹💍❤️",
  "So, on your birthday, I just wanted to remind you how amazing you are and what a beautiful personality you have. ❤️🫶",
  "May this year bring you countless reasons to smile, endless happiness, and everything you wish to achieve. 🌸✨ And ho, jaldi majhya gharachi Lakshmi banun majhya ghari ye! 🤪🏡❤️🎂",
  "Tere bare mein bolne ke liye aise 50 pages bhi kam padenge, but there are some special things I really wanted to share with you. 🥹❤️",
  "Wishing you many, many happy returns of the day, maauuu (wife)! 🥳🎂😘❤️❤️",
  '— Chaitanya',
]

export default function LetterSection({ onNext, onBack }) {
  const [index, setIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')

  const fullText = useMemo(() => letter.join('\n\n'), [])

  useEffect(() => {
    setIndex(0)
    setDisplayed('')
    const interval = setInterval(() => {
      setIndex((current) => {
        const next = current + 1
        if (next > fullText.length) {
          clearInterval(interval)
          return current
        }
        setDisplayed(fullText.slice(0, next))
        return next
      })
    }, 28)
    return () => clearInterval(interval)
  }, [fullText])

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9 }}
      className="glass-card border-white/10 px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12 shadow-glow"
    >
      <div className="max-w-xs sm:max-w-2xl lg:max-w-4xl space-y-6 sm:space-y-8">
        <div className="space-y-2 sm:space-y-3 lg:space-y-4">
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.35em] text-pink-200/80">
            A letter from the heart
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white">
            For the beautiful soul.
          </h2>
        </div>

        <div className="text-sm sm:text-base lg:text-lg leading-7 sm:leading-8 text-white/85 whitespace-pre-wrap font-light">
          {displayed}
        </div>
      </div>
    </motion.section>
  )
}
