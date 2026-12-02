import './index.css'

const SuggestionItem = props => {
  const {suggestionList, onSuggestionClick} = props
  const {suggestion} = suggestionList
  const onClicked = () => {
    onSuggestionClick(suggestion)
  }
  return (
    <li className="list-container">
      <p>{suggestion}</p>
      <img
        src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
        alt="arrow"
        className="arrow-image"
        onClick={onClicked}
      />
    </li>
  )
}

export default SuggestionItem
