export const IngredientForm = (props) => {
    return (
        <div>
            <input
                placeholder="שם רכיב"
                value={props.ingredient.name}
                onChange={e => props.onChange(props.index, "name", e.target.value)}
            />
            <input
                type="number"
                placeholder="כמות"
                value={props.ingredient.amount}
                onChange={e => props.onChange(props.index, "amount", e.target.value)}
            />
        </div>
    )
}