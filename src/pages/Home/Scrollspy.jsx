import React from 'react'

export default function Scrollspy() {
  return (
    <div>
      <div className="row my-5">
  <div className="col-4">
    <div id="list-example" className="list-group">
      <a className="list-group-item list-group-item-action" href="#list-item-1">Item 1</a>
      <a className="list-group-item list-group-item-action" href="#list-item-2">Item 2</a>
      <a className="list-group-item list-group-item-action" href="#list-item-3">Item 3</a>
      <a className="list-group-item list-group-item-action" href="#list-item-4">Item 4</a>
    </div>
  </div>
  <div className="col-8">
    <div data-bs-spy="scroll" data-bs-target="#list-example" data-bs-smooth-scroll="true" className="scrollspy-example" tabIndex="0">
      <h4 id="list-item-1">Item 1</h4>
      <p>... Lorem ipsum dolor sit, amet consectetur adipisicing elit. Minima sequi ducimus amet odit unde reiciendis enim tempora consectetur necessitatibus. Dignissimos, distinctio tempore? Laboriosam distinctio totam esse obcaecati enim, repellat nesciunt.</p>
      <h4 id="list-item-2">Item 2</h4>
      <p>... Lorem ipsum dolor sit, amet consectetur adipisicing elit. Minima sequi ducimus amet odit unde reiciendis enim tempora consectetur necessitatibus. Dignissimos, distinctio tempore? Laboriosam distinctio totam esse obcaecati enim, repellat nesciunt.</p>
      <h4 id="list-item-3">Item 3</h4>
      <p>... Lorem ipsum dolor sit, amet consectetur adipisicing elit. Minima sequi ducimus amet odit unde reiciendis enim tempora consectetur necessitatibus. Dignissimos, distinctio tempore? Laboriosam distinctio totam esse obcaecati enim, repellat nesciunt.</p>
      <h4 id="list-item-4">Item 4</h4>
      <p>... Lorem ipsum dolor sit, amet consectetur adipisicing elit. Minima sequi ducimus amet odit unde reiciendis enim tempora consectetur necessitatibus. Dignissimos, distinctio tempore? Laboriosam distinctio totam esse obcaecati enim, repellat nesciunt.</p>
    </div>
  </div>
</div>
    </div>
  )
}
