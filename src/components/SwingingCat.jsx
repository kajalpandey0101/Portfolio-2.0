import './SwingingCat.css'

const Nested = ({ className, depth, children }) =>
  depth <= 0 ? (
    <>{children}</>
  ) : (
    <div className={className}>
      <Nested className={className} depth={depth - 1}>
        {children}
      </Nested>
    </div>
  )

export default function SwingingCat() {
  return (
    <div className="cat-stage">
      <div className="all-wrap">
        <div className="all">
          <div className="yarn" />
          <div className="cat-wrap">
            <div className="cat">
              <div className="cat-upper">
                <div className="cat-leg" />
                <div className="cat-leg" />
                <div className="cat-head">
                  <div className="cat-ears">
                    <div className="cat-ear" />
                    <div className="cat-ear" />
                  </div>
                  <div className="cat-face">
                    <div className="cat-eyes" />
                    <div className="cat-mouth" />
                    <div className="cat-whiskers" />
                  </div>
                </div>
              </div>
              <div className="cat-lower-wrap">
                <div className="cat-lower">
                  <Nested className="cat-leg" depth={16}>
                    <div className="cat-paw" />
                  </Nested>
                  <Nested className="cat-leg" depth={16}>
                    <div className="cat-paw" />
                  </Nested>
                  <Nested className="cat-tail" depth={15}>
                    <div className="cat-tail -end" />
                  </Nested>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}