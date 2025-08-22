function Button(props) {
  return (
    <div>
      <button className={`${props.classes} cursor-pointer`}>
        {props.value}
      </button>
    </div>
  );
}

export default Button;
