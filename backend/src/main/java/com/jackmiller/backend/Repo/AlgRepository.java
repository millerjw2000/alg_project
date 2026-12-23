package com.jackmiller.backend.Repo;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import org.springframework.jdbc.core.RowMapper;

import com.jackmiller.backend.Model.Alg;

@Repository 
public class AlgRepository {

    private JdbcTemplate template;
    private String tableName = "algs";

    @Autowired
    public void setTemplate(JdbcTemplate template) {
        this.template = template;
    }
    
    private RowMapper<Alg> mapper = new RowMapper<Alg>() {
        @Override
        public Alg mapRow(ResultSet rs, int row) throws SQLException {
        
            Alg a = new Alg();
            
            a.setId(rs.getString("id"));
            a.setUserId(rs.getString("user_id"));
            a.setCreationTime((rs.getTimestamp("creation_time").toLocalDateTime()));
            a.setLastUpdated((rs.getTimestamp("last_updated").toLocalDateTime()));
            a.setName(rs.getString("name"));
            a.setDescription(rs.getString("desc"));

            return a;

        }
    };

    public void enter(Alg alg) {

        String query = "INSERT INTO " + tableName + " (id,user_id,creation_time,last_updated,name,desc) " +
        "VALUES (?,?,?,?,?,?)";
        template.update(query,
            alg.getId(),
            alg.getUserId(),
            alg.getCreationTime(),
            alg.getLastUpdated(),
            alg.getName(),
            alg.getDescription()
        );

    }

    public ArrayList<Alg> getAll(String userId) {
        String query = "SELECT * FROM " + tableName + " WHERE user_id = ? ORDER by last_updated ASC";
        ArrayList<Alg> algs = new ArrayList<Alg>(template.query(query,mapper,userId));
        return algs;
    }

    public boolean nameExists(String userId, String name) {

        String query = "SELECT EXISTS (" +
                   "SELECT 1 FROM " + tableName +
                   " WHERE user_id = ? AND name = ?" +
                   ")";

        return Boolean.TRUE.equals(
            template.queryForObject(query, Boolean.class, userId, name)
        );
    }

    public Alg findById(String id) {

        String query = "SELECT * FROM " + tableName +
        " WHERE id= ?";
        try { 
            Alg alg = template.queryForObject(query,this.mapper,id);
            return alg;
        } catch (Exception e) {
            System.out.println(e.getLocalizedMessage());
            return null;
        }

    }

    public Alg findByName(String name, String userId) {

        String query = "SELECT * FROM " + tableName +
        " WHERE user_id = ? AND name = ?";
        try { 
            Alg alg = template.queryForObject(query,this.mapper,userId,name);
            return alg;
        } catch (Exception e) {
            System.out.println(e.getLocalizedMessage());
            return null;
        }
    }

    public boolean idExists(String userId, String id) {

        String query = "SELECT EXISTS (" +
                   "SELECT 1 FROM " + tableName +
                   " WHERE user_id = ? AND id = ?" +
                   ")";

        return Boolean.TRUE.equals(
            template.queryForObject(query, Boolean.class, userId, id)
        );
    }

    public void delete(String id) {
        String query = "DELETE FROM " + tableName + " WHERE id = ?";
        template.update(query, id);
    }

    public void update(Alg alg) {
        String query = "UPDATE " + tableName +
        " SET last_updated = ?,name = ?,desc = ? WHERE id = ?";
        template.update(query,alg.getLastUpdated(),alg.getName(),alg.getDescription(),alg.getId());
    }

}
