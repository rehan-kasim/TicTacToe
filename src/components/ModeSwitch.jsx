function ModeSwitch(props) {

  const options = props.options;
  const selected = props.selected;
  const onChange = props.onChange;

  let selectedIndex = 0;

  for (let i = 0; i < options.length; i++){
    if (options[i].value === selected) {
      selectedIndex = i;
    }
  }

  const pillStyle = {
    width: 100 / options.length + "%",
    transform: "translateX(" + selectedIndex * 100 + "%)"
  }
  
  return (
    <div className="rounded-xl border-2 border-(--ink) p-1">
      <div className="relative flex">
        <div className="absolute inset-y-0 left-0 rounded-lg bg-(--ink) transition-transform duration-300 ease-out"
          style={pillStyle}>
        </div>
        
        {options.map((option) => {

          let buttonClass = "relative z-10 duration-300 flex-1 rounded-lg px-3 py-2.5 text-sm font-bold transition-colors md:text-base focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-(--o) ";
  
          if (option.value === selected) {
            buttonClass = buttonClass + " text-(--paper)"
          } else {
            buttonClass = buttonClass + " text-(--ink)"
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
    </div>
  )
}

export default ModeSwitch;