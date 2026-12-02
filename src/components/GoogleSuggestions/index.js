import {Component} from 'react'

import './index.css'

import SuggestionItem from '../SuggestionItem'

class GoogleSuggestionsList extends Component {
  state = {
    suggestionListContainer: this.props.suggestionsList,
    searchInput: '',
  }

  onChange = event => {
    this.setState({searchInput: event.target.value})
  }

  onSuggestionClick = suggestion => {
    this.setState({searchInput: suggestion})
  }

  render() {
    const {suggestionListContainer, searchInput} = this.state
    const filteredSuggestions = suggestionListContainer.filter(eachItem =>
      eachItem.suggestion.toLowerCase().includes(searchInput.toLowerCase()),
    )
    return (
      <div className="bg-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/google-logo.png"
          alt="google logo"
          className="google"
        />
        <div className="search-ele">
          <div className = "search-component">
            <img
            src="https://assets.ccbp.in/frontend/react-js/google-search-icon.png"
            alt="search icon"
            className="search-icon"
            />
            <input
              type="search"
              placeholder="Search Google"
              className="search"
              onChange={this.onChange}
              value={searchInput}
            />
          </div>
          <ul>
            {filteredSuggestions.map(eachItem => (
              <SuggestionItem
                suggestionList={eachItem}
                key={eachItem.id}
                onSuggestionClick={this.onSuggestionClick}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default GoogleSuggestionsList
