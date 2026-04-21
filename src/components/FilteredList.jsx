import React, { Component } from 'react';
import { DropdownButton, Dropdown, Form } from 'react-bootstrap';
import './FilteredList.css';

class FilteredList extends Component {

    constructor(props) {
        super(props);
        this.state = {
            type: "All",
            search: ""
        };
    };

    onFilter = (eventKey) => {
        this.setState({ type: eventKey });
    }

    onSearch = (event) => {
        this.setState({ search: event.target.value.toLowerCase() });
    }

    filterItem = (item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .search(this.state.search) !== -1;
        const matchesType = this.state.type === "All" || item.type === this.state.type;
        return matchesSearch && matchesType;
    }

    render() {
        const filteredItems = this.props.items.filter(this.filterItem);

        return (
            <div className="filtered-list">
                <Form.Control
                    type="text"
                    placeholder="Search produce..."
                    value={this.state.search}
                    onChange={this.onSearch}
                    className="mb-3 filtered-list__search"
                />

                <DropdownButton
                    title={`Filter: ${this.state.type}`}
                    onSelect={this.onFilter}
                    className="mb-3"
                >
                    <Dropdown.Item eventKey="All">All</Dropdown.Item>
                    <Dropdown.Item eventKey="Fruit">Fruit</Dropdown.Item>
                    <Dropdown.Item eventKey="Vegetable">Vegetables</Dropdown.Item>
                </DropdownButton>

                <ul className="filtered-list__list">
                    {filteredItems.length > 0 ? (
                        filteredItems.map((item) => (
                            <li key={item.name} className="filtered-list__item">
                                {item.name} ({item.type})
                            </li>
                        ))
                    ) : (
                        <li className="filtered-list__empty">No matching items found.</li>
                    )}
                </ul>
            </div>

        );
    }

};

export default FilteredList;
