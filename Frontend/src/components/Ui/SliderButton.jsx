
const SliderButton = ({name,disabled,HandlePermissionChange,permission}) => {
  return (
    <div>

        <label className="inline-flex  items-center cursor-pointer select-none">
            <input
                type="checkbox"
                disabled={disabled}
                checked={permission.include}
                className="sr-only peer"
                onChange={(e) => {
                  if (HandlePermissionChange && name) {
                    HandlePermissionChange(name, e.target.checked);
                  }
                }}
            />
            <div className="w-9 h-5 bg-zinc-200 peer-focus:outline-none rounded-full peer-disabled:cursor-not-allowed
                peer peer-checked:after:translate-x-full  rtl:peer-checked:after:-translate-x-full after:content-['']
                after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600 relative"></div>
         </label>
    </div>
  )
}

export default SliderButton;
