function ModeSwitch(props) {

  const options = props.options;
  const selected = props.selected;
  const onChange = props.onChange;

  return (
    <div className="flex rounded-xl border-2 border-(--ink) p-1">
      {options.map((option) => {

        let buttonClass = "flex-1 rounded-lg px-3 py-2.5 text-sm font-bold transition-colors md:text-base focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-(--o) ";

        if (option.value === selected) {
          buttonClass = buttonClass + "bg-(--ink) text-(--paper)"
        } else {
          buttonClass = buttonClass + "bg-transparent text-(--ink)"
        }

        return (
          <button key={option.value}
            className={buttonClass}
            onClick={() => {
              onChange(option.value)
            }}>{option.label}
          </button>
        )
      })}
    </div>
  )
}

export default ModeSwitch;