import React, { useState } from "react"
import "./LeftSideBar.scss"
import { Collapse, Form } from "react-bootstrap"
import { LeftSideBarProps, RadioButtonProps } from "../typedefs"

function UpOrDownIcon({ up }: { up?: boolean }) {
  return (
    <span className="icon">
      {up
        ? <i className="fa fa-chevron-up" />
        : <i className="fa fa-chevron-down" />}
    </span>
  )
}

function RadioButton({ id, name, radioName }: RadioButtonProps) {
  return (
    <li key={id}>
      <Form.Check type="radio" label={name} id={id} name={radioName} />
    </li>
  )
}

export function LeftSideBar({
  clientList = [],
  requestList = [],
  sourceList = [],
  directionInOut = [],
  directionIntExt = [],
  handleChangeSource,
}: LeftSideBarProps) {

  const [clientListFilter, setClientList] = useState(true)
  const [requestFilter, setRequestFilter] = useState(true)
  const [sourceFilter, setSourceFilter] = useState(true)
  const [directionFilter, setDirection] = useState(true)

  return (
    <div className="trcc-plugin-left-sidebar">
      <div className="boxes">
        <div
          className="filter-head"
          onClick={() => setClientList(!clientListFilter)}
          aria-controls="client-list"
          aria-expanded={clientListFilter}
        >
          <UpOrDownIcon up={clientListFilter} />
          <span className="title">Client List</span>
        </div>
        <div className="collapse-content">
          <Collapse in={clientListFilter}>
            <ul id="client-list">
              {clientList.map(function (value) {
                return (
                  <li key={value.id}>{value.name}</li>
                )
              })}
            </ul>
          </Collapse>
        </div>
      </div>
      <div className="boxes">
        <div
          className="filter-head"
          onClick={() => setRequestFilter(!requestFilter)}
          aria-controls="client-list"
          aria-expanded={requestFilter}
        >
          <UpOrDownIcon up={requestFilter} />
          <span className="title">Request</span>
        </div>
        <div className="collapse-content">
          <Collapse in={requestFilter}>
            <ul>
              {requestList.map(function (value) {
                return (
                  <li key={value.id}>
                    <Form.Check type="checkbox" label={value.name} id={value.id} />
                  </li>
                )
              })}
            </ul>
          </Collapse>
        </div>
      </div>
      <div className="boxes">
        <div
          className="filter-head"
          onClick={() => setSourceFilter(!sourceFilter)}
          aria-controls="client-list"
          aria-expanded={sourceFilter}
        >
          <UpOrDownIcon up={sourceFilter} />
          <span className="title">Source</span>
        </div>
        <div className="collapse-content">
          <Collapse in={sourceFilter}>
            <ul>
              {sourceList.map(function (value) {
                return (
                  <li key={value.id}>
                    <Form.Check
                      type="checkbox"
                      label={value.name}
                      id={value.id}
                      onChange={handleChangeSource}
                      name={value.id}
                    />
                  </li>
                )
              })}
            </ul>
          </Collapse>
        </div>
      </div>
      <div className="boxes">
        <div
          className="filter-head"
          onClick={() => setDirection(!directionFilter)}
          aria-controls="client-list"
          aria-expanded={directionFilter}
        >
          <UpOrDownIcon up={directionFilter} />
          <span className="title">Direction</span>
        </div>
        <div className="collapse-content">
          <Collapse in={directionFilter}>
            <ul>
              {directionInOut.map(function ({ id, name, radioName }) {
                return (
                  <RadioButton key={id} id={id} name={name} radioName={radioName} />
                )
              })}
              <hr />
              {directionIntExt.map(function ({ id, name, radioName }) {
                return (
                  <RadioButton key={id} id={id} name={name} radioName={radioName} />
                )
              })}
            </ul>
          </Collapse>
        </div>
      </div>
    </div>
  )
}
