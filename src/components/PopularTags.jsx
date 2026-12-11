function PopularTags({
  tags,
  tagsLoading,
  selectedTag,
  onTagClick,
  onClear,
}) {
  return (
    <section className="tags-section">
      <h3>Popular tags</h3>

      <div className="popular-tags">
        {tagsLoading && <p>Загрузка тегов...</p>}

        {!tagsLoading &&
          tags.slice(0, 10).map((tag) => (
            <button
              className={`tag ${selectedTag === tag ? 'selected' : ''}`}
              key={tag}
              onClick={() => onTagClick(tag)}
            >
              {tag}
            </button>
          ))}
      </div>

      {selectedTag && (
        <button className="clear-filter" onClick={onClear}>
          Сбросить фильтр ×
        </button>
      )}
    </section>
  );
}

export default PopularTags;