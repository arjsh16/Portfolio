"use client"
import { motion, useViewportScroll, useTransform } from "framer-motion"
import { ReactNode, useRef, useEffect, useState } from "react"

interface ScrollAnimatedProps {
  children: ReactNode
  offset?: number // optional, how much the element moves
}

export default function ScrollAnimated({ children, offset = 50 }: ScrollAnimatedProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useViewportScroll()
  const [elementTop, setElementTop] = useState(0)
  const [elementHeight, setElementHeight] = useState(0)

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect()
      setElementTop(rect.top + window.scrollY)
      setElementHeight(rect.height)
    }
  }, [ref])

  const y = useTransform(
    scrollYProgress,
    [elementTop / document.body.scrollHeight, (elementTop + elementHeight) / document.body.scrollHeight],
    [offset, 0]
  )

  const opacity = useTransform(
    scrollYProgress,
    [elementTop / document.body.scrollHeight, (elementTop + elementHeight) / document.body.scrollHeight],
    [0, 2]
  )

  return (
  <motion.div
  ref={ref}
  style={{ y, opacity}}
  className="transition-colors duration-250 bg-white dark:bg-gray-900"
    >
    {children}
    </motion.div>
  )
}
