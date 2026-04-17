const ButtonSpinner = () => (
  <span className="relative h-4 w-4">
    <span className="absolute inset-0 animate-spin">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute left-1/2 top-1/2 h-[2px] w-[6px] -translate-x-1/2 -translate-y-1/2 bg-current rounded"
          style={{
            transform: `rotate(${i * 45}deg) translateY(-6px)`,
            opacity: 1 - i * 0.3,
          }}
        />
      ))}
    </span>
  </span>
)

export default ButtonSpinner
