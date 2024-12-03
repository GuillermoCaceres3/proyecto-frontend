import { CommentCount } from 'disqus-react';

const CommentSection = ({ article }) => {
    <CommentCount
        shortname='auxiliadorach'
        config={
            {
                url: this.props.article.url,
                identifier: this.props.article.id,
                title: this.props.article.title,
            }
        }
    >
        {/* Placeholder Text */}
        Comments
    </CommentCount>
}

export default CommentSection;