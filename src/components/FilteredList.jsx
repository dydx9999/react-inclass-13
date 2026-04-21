import React, { Component } from 'react';
import { DropdownButton, Dropdown } from 'react-bootstrap';

class FilteredList extends Component {

    constructor(props) {
        super(props);
        this.state = {
            type: "All"
        };
    };

    onFilter = (eventKey) => {
        this.setState({ type: eventKey });
    }

    filterItem = (item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .search(this.state.search) !== -1;
        const matchesType = this.state.type === "All" || item.type === this.state.type;
        return matchesSearch && matchesType;
    }

    render() {
        return (
            <DropdownButton title="Filter" onSelect={this.onFilter}>
                <Dropdown.Item eventKey="All">All</Dropdown.Item>
                <Dropdown.Item eventKey="Fruit">Fruit</Dropdown.Item>
                <Dropdown.Item eventKey="Vegetable">Vegetables</Dropdown.Item>
            </DropdownButton>

        );
    }

};

export default FilteredList;
