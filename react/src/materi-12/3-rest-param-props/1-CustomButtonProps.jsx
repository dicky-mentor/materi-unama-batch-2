export default function CustomButton({ children, size, variant, ...rest }) {
  return (
    <button
      style={{
        fontSize: size ? size : '16px',
        backgroundColor: variant ? `${variant}` : `red`,
        padding: '20px',
        color: variant === 'black' ? 'white' : 'black',
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
