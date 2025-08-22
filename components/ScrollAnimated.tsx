"use client"
import { motion, useViewportScroll, useTransform } from "framer-motion"
import { ReactNode, useRef, useEffect, useState } from "react"

interface ScrollAnimatedProps {
  children: ReactNode
  offset?: number
}

export default function ScrollAnimated({ children, offset = 50 }: ScrollAnimatedProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useViewportScroll()
  const [elementTop, setElementTop] = useState(0)
  const [elementHeight, setElementHeight] = useState(0)
  const [scrollRange, setScrollRange] = useState([0, 1]) // fallback for SSR

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect()
      const top = rect.top + window.scrollY
      const height = rect.height
      setElementTop(top)
      setElementHeight(height)
      setScrollRange([top / document.body.scrollHeight, (top + height) / document.body.scrollHeight])
    }
  }, [ref])

  const y = useTransform(scrollYProgress, scrollRange, [offset, 0])
  const opacity = useTransform(scrollYProgress, scrollRange, [0, 2])

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      className="transition-colors duration-250 bg-white dark:bg-gray-900"
    >
      {children}
    </motion.div>
  )
}
