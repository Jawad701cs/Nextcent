function Input(props) {
  return (
    <div>
      <input
        type={props.type}
        placeholder="Your email address"
        className={`${props.classes}`}
      />
    </div>
  );
}

export default Input;
